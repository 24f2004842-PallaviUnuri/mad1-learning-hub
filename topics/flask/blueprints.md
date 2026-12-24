---
title: Flask Blueprints
---

# Flask Blueprints

A Blueprint groups related Flask routes and other resources so you can organize a growing application into modules. For example, a shop can keep product routes together and account routes in another module.

# 1. What is a Blueprint?

Create a Blueprint with `Blueprint(...)`, add routes using `@blueprint.route(...)`, and register it with the Flask application. The Blueprint becomes part of the application when it is registered.

# 2. Create a small example

Use this folder structure. The empty `shop/__init__.py` makes `shop` a Python package.

```text
project/
  app.py
  shop/
    __init__.py
    routes.py
```

In `shop/routes.py`, create the Blueprint and define a route.

```python
from flask import Blueprint

shop = Blueprint("shop", __name__)

@shop.route("/products")
def products():
    return "Product list"
```

In `app.py`, create the application and register the Blueprint.

```python
from flask import Flask
from shop.routes import shop

app = Flask(__name__)
app.register_blueprint(shop, url_prefix="/shop")

if __name__ == "__main__":
    app.run(debug=True)
```

Run `python app.py` from the project folder in your local development environment. Open `http://127.0.0.1:5000/shop/products` to see `Product list`.

# 3. How registration works

- `"shop"` is the Blueprint name and becomes the endpoint namespace.
- `@shop.route("/products")` defines a route within the Blueprint.
- `register_blueprint` attaches the routes to the application.
- `url_prefix="/shop"` adds `/shop` before the route path. Without the prefix, the URL would be `/products`.
- Use `url_for("shop.products")` to generate the URL for the `products` endpoint inside a request context.

# 4. Templates and static files

A Blueprint can also define `template_folder` and `static_folder` when it is created. For example, `Blueprint("shop", __name__, template_folder="templates")` lets Flask look in the Blueprint’s templates directory. A template such as `shop/templates/shop/products.html` can be rendered with `render_template("shop/products.html")` after importing `render_template` from Flask. The extra `shop/` directory helps avoid filename collisions with other templates.
