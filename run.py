from app import create_app

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)
# https://www.python.org/downloads/
# python -m venv .venv // linux : source .venv/bin/activate
# pip install -r requirements.txt
# set FLASK_APP=run.py // linux : export FLASK_APP=run.py
# flask db init
# flask db migrate -m "Initial migration"
# flask db upgrade
