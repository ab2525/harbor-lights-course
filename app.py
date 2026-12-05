from datetime import date

from flask import Flask, redirect, render_template, request, url_for

import config
import db


def fmt_date(iso):
    d = date.fromisoformat(iso)
    return d.strftime("%A %d %B %Y")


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
            booking_id = db.add_booking(
                app.config["DATABASE"],
                request.form["name"],
                request.form["day"],
                request.form["time"],
                party,
            )
            return redirect(url_for("confirmation", booking_id=booking_id))
        return render_template("book.html")

    @app.route("/booking/<int:booking_id>/confirmation")
    def confirmation(booking_id):
        booking = db.get_booking(app.config["DATABASE"], booking_id)
        if booking is None:
            return "No such booking.", 404
        return render_template(
            "confirmation.html", booking=booking, pretty_day=fmt_date(booking["day"])
        )

    return app


if __name__ == "__main__":
    create_app().run(debug=True)
