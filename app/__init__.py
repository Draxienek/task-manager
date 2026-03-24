from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate

from config import Config
# creates database object from sqlAlchemy
db = SQLAlchemy()
# creates migrate object from Migrate
migrate = Migrate()


def create_app():
    """creates app from Flask"""
    app = Flask(__name__)
    # register config from config object which is in config.py
    app.config.from_object(Config)

    # connects db with app
    db.init_app(app)
    # connects migrate with app and db
    migrate.init_app(app, db)

    # late import, evade circular import(when app is starting to import from other parts which are still not loaded)
    from app.routes import main

    app.register_blueprint(main)  # register blueprint from routes

    from app import models  # app import models so we can use them with migrate

    return app
