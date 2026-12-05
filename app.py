from flask import Flask, redirect, render_template, request, url_for

import config
import db


def create_app(database=None):
    app = Flask(__name__)
    app.config.from_object(config)
    if database:
        app.config["DATABASE"] = database
    db.init_db(app.config["DATABASE"])

    @app.route("/")
    def index():
        return render_template("index.html")

    @app.route("/book", methods=["GET", "POST"])
    def book():
        if request.method == "POST":
            party = int(request.form["party"])
            if party < 1:
                return "Party size must be at least 1.", 400
            db.add_booking(
                app.config["DATABASE"],
                request.form["name"],
                request.form["day"],
                request.form["time"],
                party,
            )
            return redirect(url_for("thanks"))
        return render_template("book.html")

    @app.route("/book/thanks")
    def thanks():
        return render_template("thanks.html")

    return app


if __name__ == "__main__":
    create_app().run(debug=True)
