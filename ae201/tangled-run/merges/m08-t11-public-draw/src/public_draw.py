from .draw import draw_all


def public_draw_text():
    return "\n".join(
        "\n".join([race, *(f"  lane {l['lane']}: {l['crew']}" for l in lanes)])
        for race, lanes in draw_all().items()
    )
