from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, DeclarativeBase

DATABASE_URL = "mysql+pymysql://root:1234@localhost:3306/carwash"

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

class Base(DeclarativeBase):
    pass


def ensure_schema():
    with engine.connect() as connection:
        columns = connection.execute(text("SHOW COLUMNS FROM bookings")).fetchall()
        column_names = [row[0] for row in columns]

        if "service_id" not in column_names:
            connection.execute(text("ALTER TABLE bookings ADD COLUMN service_id INT"))
            connection.commit()

        if "service" not in column_names:
            connection.execute(text("ALTER TABLE bookings ADD COLUMN service VARCHAR(100)"))
            connection.commit()