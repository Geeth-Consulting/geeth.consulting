The home page of this website shows one 3D scene of 5,000 blocks. As you scroll, the same blocks turn from our logo into a crowd, a city, a globe, a house and a database. We wrote the code for it ourselves, without a 3D library. Before compression it is about 20 kilobytes, less than many photos.

## One idea, not nine animations

GEETH does several things that look unrelated: recruiting, consulting, sign-in, design, databases. We wanted to show that they come from the same workshop. So there is only one set of blocks. A person's shoulder becomes a brick of the house, and later a piece of a database.

This also keeps the page light. There are no 3D models or videos to download. Each shape is a short function that says where its blocks belong:

```
for (const [x, y, z] of ball(2900)) {
  const land = isLand(x, y, z);
  add(x, y, z, land ? tall : flat);
}
```

That is the globe, slightly shortened.

## The graphics card does the moving

If the processor had to move 5,000 blocks for every picture, scrolling would stutter. Instead, both shapes are handed to the graphics card once. For each picture the page sends little more than a camera position and one number between 0 and 1: how far the change has come. The card works out where every block is, and in which direction it tumbles.

Each block starts a little later than the ones below it, so things build themselves from the ground up.

## Rules we set for ourselves

- **The text comes first.** Every word is ordinary HTML that is there before the 3D code loads. Search engines, AI assistants and screen readers lose nothing.
- **Nobody has to watch it move.** If a device asks for less motion, the page shows finished shapes and skips the flying.
- **Slow devices get a simpler picture.** The page measures itself, and turns off the shadows when it cannot keep up.
- **It rests when you do not see it.** Nothing is drawn while the scene is off the screen.
- **It follows the theme.** Choose another theme at the top of the page and the blocks change color with it.

## Was it worth writing ourselves?

For most 3D projects, a good library is the better choice. We needed one kind of object, one light and one shadow, so the custom version stayed small enough to understand completely. That is the same question we ask in [software engineering consulting](/consulting/software-engineering): what is the smallest thing that does the job well?

Go back to the [home page](/) and scroll slowly past the house. The roof is lifted off so you can look inside.
