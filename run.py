from app import create_app

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)
# 1 https://www.python.org/downloads/
# 2 python -m venv .venv // linux : source .venv/bin/activate
# 3 pip install -r requirements.txt
# 4 set FLASK_APP=run.py // linux : export FLASK_APP=run.py
# 5 flask db init
# 6 flask db migrate -m "Initial migration"
# 7 flask db upgrade
