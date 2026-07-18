from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.auth import create_access_token
from app.routers.auth_router import router


class FakeQuery:
    def __init__(self, result):
        self.result = result

    def filter(self, *args, **kwargs):
        return self

    def first(self):
        return self.result


class FakeSession:
    def __init__(self, user):
        self.user = user

    def query(self, model):
        return FakeQuery(self.user)

    def add(self, obj):
        return None

    def commit(self):
        return None

    def refresh(self, obj):
        return None

    def close(self):
        return None


class FakeUser:
    def __init__(self):
        self.id = 1
        self.email = "test@example.com"
        self.password = "$2b$12$ELHj4vY8sP0M2i7r1j/1X.?q9P0YxM7C8pEz5L4q7rht7d7aWxfC"
        self.role = "user"


def test_login_accepts_json_body(monkeypatch):
    import app.routers.auth_router as auth_router

    monkeypatch.setattr(auth_router, "SessionLocal", lambda: FakeSession(FakeUser()))

    app = FastAPI()
    app.include_router(router)
    client = TestClient(app)

    response = client.post(
        "/auth/login",
        json={"email": "test@example.com", "password": "secret"},
    )

    assert response.status_code == 200
    assert "access_token" in response.json()
