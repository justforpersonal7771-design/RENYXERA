import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D1 "The entity-relationship model" (30 Nov 2026). Entities, attributes and their kinds, keys, relationships with cardinality and participation, weak entities, specialisation,
 * reading a diagram against a specification, and the mapping from an ER diagram to tables. Real GATE questions (texts from public/data/questions.json, pictures read from public/images), each re-solved here,
 * five in all: 2024 FN Q24 (diagram iv), 2024 AN Q22 (A), 2020 FN Q13 (A), 2018 FN Q21 (A), 2017 AN Q22 (C).
 * Program compiled and run with gcc: an exhaustive check of the cardinality question of 2018 over every total, onto many-to-one relationship between a 3-element and a 2-element entity set.
 */
export const chapterD1: Topic = {
  id: "cs.db.v2.er1",
  title: "The entity-relationship model",
  no: "D1",
  book: [
    { t: "p", text: "Before tables there is a design. A database designer first talks to the users and writes down, in a picture, **what things the database must remember** and **how they are connected**. The **entity-relationship (ER) model** is the language of that picture: boxes for things, diamonds for the connections between them, ovals for their properties. The picture is then turned, by fixed rules, into tables." },
    { t: "p", text: "ER questions in GATE are few (five one-mark questions in the bank) and easy once the notation is clear. They ask which diagram matches a description, what a double line means, and what a many-to-one relationship with total participation implies. The chapter also gives the rules for turning a diagram into tables, which the later chapters assume." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["identify entities, attributes (simple, composite, multivalued, derived) and keys in a description;", "draw relationships with their cardinality (one-to-one, one-to-many, many-to-many) and participation (total, partial);", "recognise weak entities and the identifying relationships they depend on;", "check an ER diagram against a written specification;", "turn an ER diagram into relations, and say when a relationship's table can be merged with an entity's;", "reason about the sizes of related entity sets from their cardinality and participation."] },

    { t: "h2", text: "Entities and attributes" },
    { t: "p", text: "An **entity** is a thing that can be told apart from other things: a student, a course, a classroom. An **entity set** is the collection of entities of one kind, drawn as a **rectangle**. Each entity has **attributes**, drawn as **ovals** joined to the rectangle: the student's roll number, name and date of birth." },
    { t: "p", text: "Attributes come in kinds. A **simple** attribute is atomic (the roll number). A **composite** attribute has parts (an address made of street, city and pin code). A **multivalued** attribute can have several values for one entity (the phone numbers of a student); it is drawn with a double oval. A **derived** attribute can be computed from others (age from the date of birth); it is drawn with a dashed oval and is usually not stored. A **key attribute** identifies the entity: it is underlined." },
    { t: "p", text: "The distinction decides how the attribute becomes a table: a composite attribute is stored as its parts, a multivalued attribute needs a table of its own (because a cell holds only one value), and a derived attribute is not stored at all." },
    { t: "table", head: ["Attribute kind", "Drawn as", "Example", "In the tables"], rows: [
      ["Simple", "oval", "rollNo", "one column"], ["Composite", "oval with sub-ovals", "address(street, city)", "one column per part"], ["Multivalued", "double oval", "phone", "a separate table"],
      ["Derived", "dashed oval", "age", "not stored (computed)"], ["Key", "underlined oval", "rollNo", "primary key"],
    ], caption: "The kinds of attribute." },

    { t: "h2", text: "Relationships, cardinality and participation" },
    { t: "p", text: "A **relationship** connects entity sets: a student **registers for** a course. It is drawn as a **diamond** joined by lines to the entity sets it connects. A relationship can have attributes of its own (the grade of a student in a course belongs to the pair, not to either side alone). The number of entity sets it connects is its **degree**: binary (two), the usual case, or ternary (three)." },
    { t: "p", text: "The **cardinality ratio** says how many entities of one set may be connected to one entity of the other. **One-to-one (1:1)**: each side has at most one partner (a person and a passport). **One-to-many (1:N)**: one entity on one side has many partners on the other, but each of those has only one (a department and its employees). **Many-to-many (M:N)**: both sides may have many partners (students and courses). A **many-to-one** relationship from E1 to E2 is the same as one-to-many from E2 to E1: each E1 entity has at most one E2 partner." },
    { t: "p", text: "**Participation** says whether every entity must take part. **Total participation** (drawn as a double line) means every entity in the set must be in the relationship: every employee must belong to a department. **Partial participation** (a single line) means some entities may be left out: a department may have no employees yet." },
    { t: "fig", id: "d1-f1" },
    { t: "p", text: "Cardinality and participation together fix what is possible, and the sizes of the entity sets follow. GATE 2018: R is a **many-to-one** relationship from E1 to E2, both sets participate **totally**, and E1 has **more entities** than E2. Because E1 participates totally in a many-to-one relationship, **every entity of E1 has exactly one partner in E2** (option A). Because E2 also participates totally and there are fewer entities in E2 than in E1, several E1 entities must share an E2 partner: so some E2 entity has more than one E1 partner, which makes options C and D (each E2 entity with exactly or at most one E1 partner) false; and B, 'some E1 entity has more than one E2 partner', contradicts many-to-one. The answer is **A**." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    int total = 0, a = 0, c = 0, d = 0;
    for (int code = 0; code < 8; code++) {                  /* f: {0,1,2} -> {0,1}; each of the 3 entities of E1 has exactly one partner */
        int f[3] = {code & 1, (code >> 1) & 1, (code >> 2) & 1};
        int cnt[2] = {0, 0};
        for (int i = 0; i < 3; i++) cnt[f[i]]++;
        if (cnt[0] == 0 || cnt[1] == 0) continue;            /* total participation of E2: every E2 entity has a partner */
        total++;
        a++;                                                 /* A: every E1 entity has exactly one partner: true by construction */
        if (cnt[0] == 1 && cnt[1] == 1) c++;                 /* C: every E2 entity has exactly one E1 partner */
        if (cnt[0] <= 1 && cnt[1] <= 1) d++;                 /* D: every E2 entity has at most one E1 partner */
    }
    printf("%d %d %d %d\\n", total, a, c, d);
    return 0;
}`, out: "6 6 0 0", file: "cardinality_check.c" },
    { t: "ex", id: "d1-e1" },

    { t: "h2", text: "Weak entities" },
    { t: "p", text: "Some entities have no key of their own. A **dependent** of an employee, a **room** in a building, a **section** of a course: each is identified only by being attached to another entity, and a name or number alone is not unique. Such an entity set is a **weak entity set**, drawn with a **double rectangle**. The entity set that identifies it is the **owner** (identifying) entity set, and the relationship that links them is the **identifying relationship**, drawn with a **double diamond**." },
    { t: "p", text: "A weak entity set has a **partial key** (a discriminator): the attribute that tells apart the weak entities of the same owner, drawn with a dashed underline. The full key of a weak entity is the key of its owner **together with** its partial key. Two rooms in different buildings may both be number 101; the pair (building, room number) is unique." },
    { t: "p", text: "Two rules about participation. The weak entity set **must participate totally** in the identifying relationship, because a weak entity cannot exist without its owner: that is GATE 2024's answer, **A**. The owner need not participate totally: a building can have no rooms yet. And the identifying relationship is a **one-to-many** relationship from the owner to the weak entity set, the 'supporting many-one relationship' of the weak set. In the diagram it is the **double-bordered diamond** (GATE 2020, option A)." },
    { t: "ex", id: "d1-e2" },
    { t: "ex", id: "d1-e3" },
    { t: "callout", kind: "key", text: "Weak entity: double rectangle; identifying relationship: double diamond; the weak set participates totally; full key = owner's key + partial key." },

    { t: "h2", text: "Reading a diagram against a specification" },
    { t: "p", text: "A standard question gives a sentence and four diagrams and asks which diagram is correct. The method: list the **entity sets** the sentence names, list the **relationships** it names, and check each diagram for exactly those, with every relationship diamond joined to the right entity sets, and no extra entity set, and no direct line between two rectangles." },
    { t: "p", text: "GATE 2024 gives: 'Instructors teach courses. Students register for courses. Courses are allocated classrooms. Instructors guide students.' The entity sets are Instructor, Course, Student and Classroom. The relationships are Teaches (Instructor, Course), Registration (Student, Course), Allocation (Course, Classroom) and Guides (Instructor, Student). Diagram (i) makes Registration an entity attached to Course and leaves Student outside the registration, so the relationship between students and courses is missing. Diagram (ii) has an entity set Projects that the sentence never mentions. Diagram (iii) joins Classroom and Course by a direct line as well as through the Allocation diamond, which is not allowed (entity sets connect only through relationships). Diagram (iv) has the four entity sets and the four relationships and nothing else: **option D**." },
    { t: "fig", id: "d1-f2" },
    { t: "ex", id: "d1-e4" },

    { t: "h2", text: "Specialisation and aggregation" },
    { t: "p", text: "An entity set can have **subclasses** that are special cases: Employee has the subclasses Engineer and Manager. **Specialisation** (top-down) creates the subclasses; **generalisation** (bottom-up) merges common features into a superclass. A subclass **inherits** all the attributes of its superclass and may add its own. The link is drawn as an **ISA** triangle. The specialisation can be **disjoint** (an entity is in at most one subclass) or **overlapping**, and **total** (every superclass entity is in some subclass) or **partial**." },
    { t: "p", text: "**Aggregation** treats a relationship as an entity so that it can take part in another relationship: a Works-on relationship between Employee and Project can itself be the subject of a Monitors relationship with Manager. The syllabus mentions the model only briefly, and the bank asks nothing on these two, so they are best remembered as vocabulary." },

    { t: "h2", text: "From the diagram to tables" },
    { t: "p", text: "The rules for turning an ER diagram into relations are mechanical. Each **strong entity set** becomes a table whose columns are its attributes and whose primary key is its key. A **composite** attribute becomes its parts. A **multivalued** attribute becomes a new table with the entity's key and one value per row. A **weak entity set** becomes a table with its own attributes plus the owner's key, and its primary key is the owner's key plus its partial key, with a foreign key to the owner." },
    { t: "p", text: "A **many-to-many** relationship becomes a table of its own, with the keys of the two entity sets (together forming its primary key) and the relationship's attributes. A **one-to-many** relationship needs no table: the key of the **one** side is added to the table of the **many** side as a **foreign key**. A **one-to-one** relationship is similar: add the key of one side to the other. The **many side** is the entity set whose entities each have at most one partner: the foreign key goes there." },
    { t: "p", text: "This gives the rule that GATE 2017 tests. When can the table of a relationship R between A and B be **merged** with the table of A? When each A entity takes part in **at most one** R relationship, so that the foreign key to B can sit as a column in A: R is **many-to-one from A to B**. And if A participates **totally**, no row of A needs a NULL in that column, so the merge is clean. The answer is **C**: relationship R many-to-one and the participation of A in R total." },
    { t: "ex", id: "d1-e5" },
    { t: "table", head: ["Relationship", "Becomes", "Primary key"], rows: [
      ["many-to-many", "its own table of both keys + attributes", "both keys together"], ["one-to-many", "foreign key on the many side", "unchanged"],
      ["one-to-one", "foreign key on either side (prefer the side with total participation)", "unchanged"], ["weak entity", "table with owner's key + partial key", "owner's key + partial key"],
    ], caption: "Mapping ER relationships to tables." },
    { t: "trap", i: 0 },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Entity set: rectangle; attribute: oval (simple, composite, multivalued double oval, derived dashed, key underlined); relationship: diamond.", "Cardinality: 1:1, 1:N, M:N. Participation: total (double line) or partial (single line).", "Many-to-one from E1 with total E1: every E1 entity has exactly one partner. With total E2 and |E1| > |E2|, some E2 entity has several E1 partners.", "Weak entity: double rectangle; identifying relationship: double diamond; the weak set always participates totally; key = owner's key + partial key.", "Diagram check: exactly the named entity sets and relationships, no extras, no direct lines between rectangles.", "To tables: many-to-many gets its own table; one-to-many puts the one-side key in the many side; the relationship table of A merges into A when A is many-to-one with total participation."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d1-f1", caption: "The cardinality ratios. Each cell shows how many partners an entity of the left set can have and how many an entity of the right set can have.", alt: "A table of the four cardinality ratios with examples.", fig: { kind: "trace", title: "Cardinality of a binary relationship", cols: ["ratio", "partners per left entity", "partners per right entity", "example"], rows: [
      { cells: ["1:1", "at most 1", "at most 1", "person – passport"] }, { cells: ["1:N", "many", "at most 1", "department – employees"] }, { cells: ["N:1", "at most 1", "many", "employee – department"] }, { cells: ["M:N", "many", "many", "student – course"] },
    ] } },
    { type: "figure", id: "d1-f2", caption: "The specification of GATE 2024 FN Q24 as a checklist. Diagram (iv) is the only one with exactly these four entity sets and four relationships.", alt: "A table of the four candidate diagrams with what is wrong or right with each.", fig: { kind: "trace", title: "Instructors, courses, students, classrooms", cols: ["diagram", "problem", "correct?"], rows: [
      { cells: ["(i)", "Registration drawn as an entity; no relationship between Student and Course", "no"], tone: "bad" }, { cells: ["(ii)", "an entity set Projects that the specification does not mention", "no"], tone: "bad" }, { cells: ["(iii)", "a direct line between Classroom and Course, as well as the Allocation diamond", "no"], tone: "bad" }, { cells: ["(iv)", "4 entity sets, 4 relationships (Teaches, Registration, Allocation, Guides), nothing extra", "yes"], tone: "ok" },
    ] } },

    { type: "example", id: "d1-e1", level: "gate", title: "GATE CS 2018 (forenoon), Q21 · 1 mark · many-to-one with total participation", file: "gate2018_fn_q21.txt", given: `R is a many-to-one relationship from E1 to E2; E1 and E2 participate totally in R; the cardinality of E1 is greater than that of E2. Which is true?
A) every entity in E1 is associated with exactly one entity in E2   B) some entity in E1 is associated with more than one entity in E2   C) every entity in E2 is associated with exactly one entity in E1   D) every entity in E2 is associated with at most one entity in E1`, find: "The true statement.", steps: [
      { say: "Many-to-one with E1 total: each E1 entity has exactly one E2 partner.", result: "A true, B false" },
      { say: "E2 total and |E1| > |E2|: some E2 entity is shared by several E1 entities.", result: "C, D false" },
    ], answer: "A", check: "The program in this chapter lists the six possible relationships between 3 and 2 entities: A holds in all six, C and D in none." },
    { type: "example", id: "d1-e2", level: "gate", title: "GATE CS 2024 (afternoon), Q22 · 1 mark · participation in the identifying relationship", file: "gate2024_an_q22.txt", given: `Which is TRUE about owner and weak entity sets and the identifying relationship?
A) the weak entity set MUST have total participation   B) the owner entity set MUST have total participation   C) both MUST   D) neither MUST`, find: "The true statement.", steps: [
      { say: "A weak entity has no key of its own and cannot exist without an owner.", result: "weak: total" },
      { say: "An owner may have no weak entities yet.", result: "owner: not required" },
    ], answer: "A", check: "The weak entity set is drawn with a double line to the identifying diamond." },
    { type: "example", id: "d1-e3", level: "gate", title: "GATE CS 2020 (forenoon), Q13 · 1 mark · the symbol of the supporting relationship", file: "gate2020_fn_q13.txt", given: `Which is used to represent the supporting many-one relationships of a weak entity set in an ER diagram?
A) diamonds with double/bold border   B) rectangles with double/bold border   C) ovals with double/bold border   D) ovals that contain underlined identifiers`, find: "The symbol.", steps: [
      { say: "The relationship is drawn as a diamond; the identifying one has a double border.", result: "A" },
      { say: "Double rectangles are the weak entity sets; double ovals are multivalued attributes; underlined ovals are keys.", result: "B, C, D are other things" },
    ], answer: "A", check: "Weak set: double rectangle. Identifying relationship: double diamond." },
    { type: "example", id: "d1-e4", level: "gate", title: "GATE CS 2024 (forenoon), Q24 · 1 mark · which diagram matches the specification", file: "gate2024_fn_q24.txt", given: `Specification S: Instructors teach courses. Students register for courses. Courses are allocated classrooms. Instructors guide students. Which of the diagrams (i) to (iv) correctly represents S?
A) (i)   B) (ii)   C) (iii)   D) (iv)`, find: "The correct diagram.", steps: [
      { say: "Entity sets: Instructor, Course, Student, Classroom. Relationships: Teaches, Registration, Allocation, Guides.", result: "4 and 4" },
      { say: "(i) lacks Student–Course; (ii) adds Projects; (iii) has a direct Classroom–Course line.", result: "all wrong" },
      { say: "(iv) has exactly the required parts.", result: "(iv)" },
    ], answer: "D", check: "Check the entity sets first, then each diamond's two ends." },
    { type: "example", id: "d1-e5", level: "gate", title: "GATE CS 2017 (afternoon), Q22 · 1 mark · merging a relationship table with an entity table", file: "gate2017_an_q22.txt", given: `Entity types A and B are connected by a relationship R with no attributes of its own. When can the relational table for R be merged with that of A?
A) R one-to-many, A total   B) R one-to-many, A partial   C) R many-to-one, A total   D) R many-to-one, A partial`, find: "The condition.", steps: [
      { say: "To merge, each A must be in at most one R pair, so the B key can be a column of A: many-to-one from A to B.", result: "many-to-one" },
      { say: "Total participation of A means every A row has a B partner: no NULLs.", result: "A total" },
    ], answer: "C", check: "With partial participation the merge also works but leaves NULLs; the clean answer is C." },

    { type: "trap", wrong: "A weak entity set is one with few attributes.", tempting: "'Weak' sounds like 'less important'.", whyWrong: "'Weak' means it has no key of its own: its entities are identified only through an owner. It may have many attributes. It is drawn with a double rectangle, depends on an identifying relationship (double diamond), and must participate totally in it.", rule: "Weak = identified through an owner; key = owner's key + partial key.", ex: { text: "Room (number) in Building: the room number alone is not unique; (building, number) is." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, five of them: 2024 FN Q24 · 2024 AN Q22 · 2020 FN Q13 · 2018 FN Q21 · 2017 AN Q22. Cardinality tells the number of partners; participation tells whether every entity must have one." },
    { type: "recall", cards: [
      { q: "Symbols for entity, attribute, relationship?", a: "Rectangle, oval, diamond." },
      { q: "A multivalued attribute?", a: "A double oval; it becomes its own table." },
      { q: "Total participation is drawn as?", a: "A double line." },
      { q: "A weak entity set and its identifying relationship?", a: "Double rectangle and double diamond." },
      { q: "The key of a weak entity?", a: "The owner's key plus its partial key." },
      { q: "Must the owner participate totally in the identifying relationship?", a: "No; the weak set must." },
      { q: "A many-to-many relationship becomes?", a: "A table of its own with both keys." },
      { q: "Where does the foreign key of a one-to-many relationship go?", a: "On the many side." },
      { q: "When can a relationship's table merge with an entity's?", a: "When the entity is many-to-one in it (at most one partner)." },
      { q: "ISA means?", a: "A subclass that inherits the superclass's attributes." },
    ] },
    { type: "check", questions: [
      { id: "d1c1", kind: "MCQ", marks: 1, q: "A multivalued attribute is stored as", options: ["A column of the entity table", "A separate table", "Not stored", "A foreign key only"], answer: "B", solution: "A cell cannot hold several values." },
      { id: "d1c2", kind: "MCQ", marks: 1, q: "In a one-to-many relationship from Department to Employee the foreign key is placed in", options: ["Department", "Employee", "A new table", "Both"], answer: "B", solution: "The many side holds the foreign key." },
      { id: "d1c3", kind: "NAT", marks: 1, q: "Entity sets Student and Course are related many-to-many. The minimum number of tables needed to represent the two entity sets and the relationship is", answer: "3", solution: "One table per entity set and one for the relationship." },
      { id: "d1c4", kind: "MSQ", marks: 2, q: "Which are true of a weak entity set?", options: ["It is drawn with a double rectangle", "It has a partial key", "It need not be linked to an owner", "Its key includes the owner's key"], answer: "A, B, D", solution: "It always depends on an owner." },
      { id: "d1c5", kind: "NAT", marks: 2, q: "A relationship R is one-to-one between A and B with both sides total. The least number of tables needed for A, B and R together is", answer: "1", solution: "Everything can be merged into one table." },
      { id: "d1c6", kind: "MCQ", marks: 1, q: "A derived attribute such as age is", options: ["Stored always", "Computed from other attributes", "Multivalued", "A key"], answer: "B", solution: "Age is computed from the date of birth." },
      { id: "d1c7", kind: "MCQ", marks: 2, q: "R is many-to-one from E1 to E2; E1 is total in R. Which must be true?", options: ["Every E2 entity has a partner", "Every E1 entity has exactly one partner", "E1 and E2 have equal size", "Some E1 entity has two partners"], answer: "B", solution: "Many-to-one means at most one; total means at least one." },
      { id: "d1c8", kind: "NAT", marks: 2, q: "A ternary relationship connects 3 entity sets, each with a key of 2 attributes, and has 1 attribute of its own, and is many-to-many-to-many. The number of columns of its table is", answer: "7", solution: "3 keys × 2 = 6 plus 1 = 7." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on the ER model", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Relational model", sub: "the next chapter", href: "/study/relational-model" }] },
    { type: "links", prereq: ["Database foundations (D0)"], usedIn: ["Relational model (D2)", "Normal forms (D6)"], cross: ["Object-oriented design"] },
  ],
};
