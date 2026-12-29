Geeth Theme is the design library behind our websites and apps. It holds 119 themes in light and dark, 227 color palettes and more than 7,800 icons, and any of our projects can use it with one import and one tag. You can try it now: open "Geeth Theme" at the top of this page.

## A theme is one line

Nobody can hand-draw 119 designs and keep them all working. So a theme is not a stylesheet. It is a short entry with a few colors and the name of a recipe, such as `soft`, `glass` or `hard`. The recipe decides corners, borders, shadows and lettering. The light and dark versions, the hover colors and the borders are all worked out from that line.

When we improve a button, it improves in every theme at once.

## Too faint to read? The build stops

The danger of many themes is that some will be ugly in a way nobody notices, and the worst way is text that is too pale. We made that a fault the computer finds. When the library is built, it compares each text color with its background. If the contrast is too low, the build stops with an error.

The same rule applies to visitors who pick their own colors in the panel. If a shade would make text unreadable, the panel adjusts it.

## Several apps change it, and none may break

Our database website, our design studio and this website all use the library, and people working on each of them add to it. That usually ends badly: somebody renames a color, and another app loses its buttons.

We keep a list of everything the library has ever promised: each theme, icon name, class name and function. A test compares the library with that list. Adding is always allowed. Removing or changing something makes the test fail. In the last few days, three projects have added themes, fonts and icons, and no app had to change anything because of it.

## What we would tell others

- Put decisions in data, not in stylesheets. Data can be checked.
- Let a machine judge contrast. People get used to their own screens.
- Write down what you have promised, and let a test remind you.

Geeth Theme is private to our own projects. If your company has several applications that should look like one family, that is work we do for clients: see [UI/UX design](/consulting/ui-ux) and [software development](/technology/software-development).
