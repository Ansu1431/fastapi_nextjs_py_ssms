from fastapi import FastAPI, HTTPException, Depends, status, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr
import sys
import os
import json
from dotenv import load_dotenv
import stripe

# Add the parent directory to the path to import modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Import from modular structure
from modules.auth.application.auth_controller import AuthController
from modules.user.application.user_controller import UserController
from modules.shared.constants.api_constants import HTTP_STATUS
from modules.shared.constants.error_constants import ERROR_MESSAGES, SUCCESS_MESSAGES
from modules.shared.constants.app_constants import APP_CONFIG

app = FastAPI(
    title=APP_CONFIG['NAME'],
    description=APP_CONFIG['DESCRIPTION'],
    version=APP_CONFIG['VERSION']
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer()

# Initialize controllers
auth_controller = AuthController()
user_controller = UserController()

# Load environment and Stripe
load_dotenv()
stripe.api_key = os.getenv("STRIPE_SECRET_KEY", "")

# Pydantic models for request/response
class LoginRequestModel(BaseModel):
    email: EmailStr
    password: str

class RegisterRequestModel(BaseModel):
    email: EmailStr
    password: str

class ApiResponseModel(BaseModel):
    success: bool
    data: dict = None
    message: str = None
    error: str = None

class CheckoutSessionRequest(BaseModel):
    price_id: str
    quantity: int = 1
    mode: str = "payment"

# Dependency to get current user from token
async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        result = await auth_controller.validate_token(credentials.credentials)
        if not result['success']:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=result.get('error', ERROR_MESSAGES['INVALID_TOKEN'])
            )
        return result['data']
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=ERROR_MESSAGES['INVALID_TOKEN']
        )

@app.get("/")
async def root():
    return {
        "success": True,
        "message": f"{APP_CONFIG['NAME']} API is running",
        "version": APP_CONFIG['VERSION']
    }

@app.post("/auth/register")
async def register(request: RegisterRequestModel):
    try:
        result = await auth_controller.register({
            'email': request.email,
            'password': request.password
        })
        
        if result['success']:
            return result
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=result.get('error', ERROR_MESSAGES['INTERNAL_ERROR'])
            )
    except HTTPException:
        raise
    except Exception as e:
        print(f"Registration error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=ERROR_MESSAGES['INTERNAL_ERROR']
        )

@app.post("/auth/login")
async def login(request: LoginRequestModel):
    try:
        result = await auth_controller.login({
            'email': request.email,
            'password': request.password
        })
        
        if result['success']:
            return result
        else:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=result.get('error', ERROR_MESSAGES['INVALID_CREDENTIALS'])
            )
    except HTTPException:
        raise
    except Exception as e:
        print(f"Login error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=ERROR_MESSAGES['INTERNAL_ERROR']
        )

@app.get("/user/profile")
async def get_user_profile(current_user = Depends(get_current_user)):
    try:
        result = await user_controller.get_profile(current_user['id'])
        
        if result['success']:
            return result
        else:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=result.get('error', ERROR_MESSAGES['USER_NOT_FOUND'])
            )
    except HTTPException:
        raise
    except Exception as e:
        print(f"Get profile error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=ERROR_MESSAGES['INTERNAL_ERROR']
        )

# Legacy endpoints for backward compatibility
@app.post("/register")
async def register_legacy(request: RegisterRequestModel):
    return await register(request)

@app.post("/login")
async def login_legacy(request: LoginRequestModel):
    return await login(request)

@app.get("/me")
async def get_current_user_info_legacy(current_user = Depends(get_current_user)):
    return await get_user_profile(current_user)

@app.get("/health")
async def health_check():
    return {
        "success": True,
        "message": "API is healthy",
        "timestamp": "2025-08-14T10:55:34.000Z",
        "version": APP_CONFIG['VERSION']
    }

# Stripe endpoints
@app.post("/stripe/create-checkout-session")
async def create_checkout_session(request: CheckoutSessionRequest, current_user = Depends(get_current_user)):
    try:
        if not stripe.api_key:
            raise HTTPException(status_code=500, detail="Stripe not configured")

        frontend_url = os.getenv("FRONTEND_URL", "http://localhost:3000")
        success_url = f"{frontend_url}/billing/success?session_id={{CHECKOUT_SESSION_ID}}"
        cancel_url = f"{frontend_url}/billing/cancel"

        checkout_session = stripe.checkout.Session.create(
            mode=request.mode,
            line_items=[{
                "price": request.price_id,
                "quantity": request.quantity,
            }],
            success_url=success_url,
            cancel_url=cancel_url,
            client_reference_id=str(current_user['id']),
            customer_email=current_user.get('email'),
            allow_promotion_codes=True,
            metadata={"user_id": str(current_user['id'])}
        )

        return {"success": True, "data": {"id": checkout_session.id, "url": checkout_session.url}}
    except stripe.error.StripeError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to create checkout session")

@app.post("/stripe/webhook")
async def stripe_webhook(request: Request):
    payload = await request.body()
    sig_header = request.headers.get('stripe-signature')
    endpoint_secret = os.getenv("STRIPE_WEBHOOK_SECRET", "")

    event = None
    try:
        if endpoint_secret:
            event = stripe.Webhook.construct_event(payload, sig_header, endpoint_secret)
        else:
            event = json.loads(payload)
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid payload")

    if event and event.get('type') == 'checkout.session.completed':
        session = event['data']['object']
        # TODO: mark user as paid, grant access, etc.

    return {"received": True}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
