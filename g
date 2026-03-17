Quick run guide for later:

1. Open terminal in project folder:
D:/BACKUP/aiws 8

2. Start database (if not already running):
- If MariaDB service exists, start it.
- If not, run:
"C:/Program Files/MariaDB 12.2/bin/mariadbd.exe" --datadir="C:/Program Files/MariaDB 12.2/data" --port=3306 --bind-address=127.0.0.1 --console

3. Apply schema once (or whenever DB is reset):
"C:/Program Files/MariaDB 12.2/bin/mysql.exe" -h 127.0.0.1 -u root -e "source D:/BACKUP/aiws 8/sql/schema.sql"

4. Install packages (if needed):
npm install

5. Start app:
npm start

6. Open:
- http://localhost:3000/
- http://localhost:3000/admin.html

Config reference:
Use .env.example for DB host/user/password/db name.
