IF DB_ID('ansu') IS NULL
  CREATE DATABASE [ansu];
GO

USE [ansu];
GO

IF OBJECT_ID('dbo.Users','U') IS NULL
BEGIN
  CREATE TABLE dbo.Users (
    id        INT IDENTITY(1,1) PRIMARY KEY,
    email     NVARCHAR(256) NOT NULL UNIQUE,
    password  NVARCHAR(255) NOT NULL,
    createdAt DATETIME2(0)  NOT NULL CONSTRAINT DF_Users_createdAt DEFAULT SYSDATETIME(),
    updatedAt DATETIME2(0)  NOT NULL CONSTRAINT DF_Users_updatedAt DEFAULT SYSDATETIME()
  );
END
GO

IF OBJECT_ID('dbo.TR_Users_SetUpdatedAt','TR') IS NULL
EXEC('CREATE TRIGGER dbo.TR_Users_SetUpdatedAt ON dbo.Users AFTER UPDATE AS
BEGIN SET NOCOUNT ON;
  UPDATE u SET updatedAt = SYSDATETIME() FROM dbo.Users u JOIN inserted i ON i.id = u.id;
END');
GO