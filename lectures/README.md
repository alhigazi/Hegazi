# Lecture materials

One folder per course. Every file listed under a course's `materials` in `assets/js/data.js`
appears on the Teaching & lectures page.

```
lectures/
  com700/   COM 700 Advanced Algorithm Design and Analysis (Ph.D.)
  cs4311/   CS 4311 Advanced Programming
  cs4211/   CS 4211 Modeling and Simulation
```

To add a file, copy it into the course folder and add a line such as:

```js
{ label: "Part 2: Design techniques and strategies", url: "lectures/com700/part2-techniques.pdf", kind: "Slides, PDF, 85 pages" }
```

Only post material you wrote or have permission to share. Slides adapted from publishers' textbook decks
(Pearson's Levitin and Deitel slides) are kept for enrolled students on the university LMS.
