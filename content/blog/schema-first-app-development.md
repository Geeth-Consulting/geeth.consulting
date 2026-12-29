Schema-first development means that you describe your data before you build anything else, and let the API and the screens follow from that description. It prevents a very common fault: a form, an API and a database that each have a slightly different idea of what an order is. GEETH IO is built around it.

## Three places, one truth

Think of a bakery that wants to keep track of its products. In many projects, a developer writes the fields of a product at least three times: in the database, in the API and in the form on the screen. Then the bakery asks for a "baked on" date. Somebody adds it to two of the three places, and the third one breaks on Friday evening.

With a schema first, the product is described once:

```
interface Product {
  name: string;
  price: number;
  inStock: boolean;
  bakedOn: Date;
}
```

Everything else is derived from it. Add a line, and the change reaches every layer. The example is simplified to show the idea. You can [change the fields yourself](/products/maya) on the Maya page and watch the screen follow.

## How GEETH IO uses the idea

- **SchematicGT.js** is our API framework. It starts from a schema in TypeScript that looks and works much like a database entity.
- **JSON holds the application.** The structure and the content of each website are stored as data, apart from the code.
- **One core code base runs all of them.** Applications are not separate piles of code. When the core gets better, each application can benefit.
- **Maya is the builder.** You drag components into place, and AI guides you inside the structure you already have.

## Where AI fits in

An AI that writes free-form code can produce something that looks right and falls apart at the first change. An AI that works within a schema has rails. It knows which fields exist and which types they have, and a mistake is easier to find, because the schema can be checked.

## When schema first is the wrong choice

If you do not know yet what you are building, a throwaway prototype teaches you faster than a careful model. Make the sketch, learn from it, and then write the schema. Our advice is to have it before the second person joins the project.

See [GEETH IO](/products/geeth-io) and [Maya](/products/maya), or ask for a [demonstration](/contact).
