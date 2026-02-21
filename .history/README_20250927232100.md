What is JSX, and why is it used?
JSX is an XML-like extension for JavaScript that lets you declaratively write UI structure inside your code, which is then compiled to efficient React.createElement() calls.

What is the difference between State and Props?
State is the component's mutable, internal memory, while Props are immutable, read-only external inputs passed down from a parent.

What is the useState hook, and how does it work?
The useState hook provides a local state variable and a setter function to functional components, where calling the setter triggers a re-render with the new value.

How can you share state between components in React?
State is shared by lifting it up to the nearest common parent, which then passes the state and its update function down as props to the necessary children.

How is event handling done in React?
Event handling uses camelCase props (like onClick) to map an element to a JavaScript function reference, which receives a consistent, cross-browser Synthetic Event object.