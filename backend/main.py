from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from routers import tasks

# テーブル自動作成
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Trello App API", version="1.0.0")

# CORS（Vite 等の任意ポートの開発サーバーから http://localhost:8000 へ直接 fetch する想定）
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tasks.router)


@app.get("/")
def root():
    return {"message": "Trello App API is running"}
