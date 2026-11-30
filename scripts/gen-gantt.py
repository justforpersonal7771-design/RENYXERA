"""Builds a `gantt` figure block (TypeScript text) from a verified schedule: one CPU lane and one lane per process.
In a process lane the running spans are highlighted and the time spent ready but not running is dimmed and labelled 'wait',
so the waiting time of the question can be read straight off the picture.
Usage from other scripts: from gen_gantt import gantt_block"""

def gantt_block(fid, caption, alt, title, arrivals, runs, unit="time"):
    names = list(arrivals)
    done = {}
    for p, a, b in runs:
        done[p] = max(done.get(p, 0), b)
    cpu = ", ".join('{ from: %d, to: %d, label: "%s", tone: "hl" }' % (a, b, p) if i % 2 == 0 else '{ from: %d, to: %d, label: "%s" }' % (a, b, p) for i, (p, a, b) in enumerate(runs))
    lanes = ['{ name: "CPU", spans: [%s] }' % cpu]
    for p in names:
        spans = []
        t = arrivals[p]
        mine = sorted((a, b) for q, a, b in runs if q == p)
        for a, b in mine:
            if a > t:
                spans.append('{ from: %d, to: %d, label: "wait", tone: "dim" }' % (t, a))
            spans.append('{ from: %d, to: %d, label: "%s", tone: "ok" }' % (a, b, p))
            t = b
        lanes.append('{ name: "%s", spans: [%s] }' % (p, ", ".join(spans)))
    marks = ", ".join('{ at: %d, label: "%s" }' % (arrivals[p], p) for p in names if arrivals[p] > 0)
    return ('    { type: "figure", id: "%s", caption: "%s", alt: "%s", fig: { kind: "gantt", title: "%s", unit: "%s", marks: [%s], lanes: [\n      %s,\n    ] } },\n'
            % (fid, caption, alt, title, unit, marks, ",\n      ".join(lanes)))
