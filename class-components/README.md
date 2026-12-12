# 🚀 Day 03 – Class Components in React

Part of my **25 Days of React.js Learning Journey**.

On Day 3, I explored React Class Components and learned how to manage component data using State and `setState()`. I also practiced event handling and dynamic UI updates by building three practical React applications.

---

## 📚 Topics Covered

### 1. Class Components

A Class Component is a JavaScript ES6 class that extends `React.Component` and contains a `render()` method to return JSX.

**Basic Syntax:**

```jsx
import React, { Component } from "react";

class Welcome extends Component {
    render() {
        return <h1>Hello React!</h1>;
    }
}

export default Welcome;
```

**Important concepts:**

- `class`: Used to define a JavaScript class.
- `extends Component`: Inherits React component functionality.
- `render()`: Returns the JSX that describes the UI.
- `export default`: Makes the component available for importing into other files.

### 2. State in React

State is an object that stores data managed by a component. It can change over time and trigger UI updates.

**State Initialization:**

```jsx
state = {
    count: 0
};
```

### 3. setState()

`setState()` is used to update the state of a class component. React schedules a re-render when state changes.

**Updating state using an object:**

```jsx
this.setState({
    count: 10
});
```

**Updating state using prevState:**

```jsx
this.setState(prevState => ({
    count: prevState.count + 1
}));
```

`prevState` provides the previous state value and is useful when the next state depends on the previous state.

**Important:** Never modify state directly. Always use `setState()` to update state in class components.

### 4. Event Handling – onClick

React supports event handling using camelCase event names such as `onClick`, `onChange` and `onSubmit`.

```jsx
<button onClick={this.OnIncrement}>
    Increase
</button>
```

- `onClick` handles button click events.
- `this.OnIncrement` passes the function reference.
- `this.OnIncrement()` calls the function immediately during rendering.

### 5. Destructuring State

We can extract state properties using JavaScript object destructuring.

```jsx
const { count } = this.state;
```

This makes accessing state values inside `render()` easier.

---

## 💻 Practical Applications

### 1. Counter Application

**Objective:** Build a counter application with Increment, Decrement and Reset functionality.

**Features:**
- Initialize count to 0.
- Increase count by 1.
- Decrease count by 1.
- Reset count to 0.
- Dynamically display the updated count.

**Concepts Practiced:**
- Class Components
- State initialization
- `this.setState()`
- `prevState`
- Event handling

### 2. Click Counter Application

**Objective:** Create an application that tracks the number of times a button is clicked.

**Features:**
- Display the initial click count as 0.
- Increase the count whenever the user clicks the button.
- Update the UI dynamically.

**Concepts Practiced:**
- Event handling using `onClick`
- State management
- Functional state updates
- Dynamic rendering

### 3. Speedometer Application

**Objective:** Build an interactive speedometer with acceleration and braking functionality.

**Features:**
- Initial speed: 0 mph.
- Accelerate speed by 10 mph.
- Decrease speed by 10 mph.
- Minimum speed: 0 mph.
- Maximum speed: 200 mph.

**Concepts Practiced:**
- Class Component State
- `setState()` and `prevState`
- Event handling
- JavaScript `Math.min()` and `Math.max()`
- Conditional button disabling using `disabled`

**Example:**

```jsx
this.setState(prevState => ({
    count: Math.min(prevState.count + 10, 200)
}));
```

---

## 🎯 Additional Practice – Bob's Fruit Counter

Built an additional application to understand independent state updates.

**Initial State:**

```jsx
state = {
    bananas: 0,
    apples: 5
};
```

**Features:**
- Increment banana count independently.
- Increment apple count independently.
- Display a dynamic sentence showing both fruit counts.
- Updating one property does not affect the other.

**Key Learning:**

Class component `setState()` shallowly merges the updated properties with the existing state.

---

## 🎤 Interview Preparation

Prepared and practiced the following technical interview questions:

1. What is React JS?
2. Is React a library or a framework?
3. What is JSX? Can browsers understand JSX directly?
4. What are React Components?
5. What is the difference between Functional and Class Components?
6. What are Props in React?
7. What is the difference between Props and State?
8. What is the purpose of the `render()` method?
9. What are Lists and Keys in React?
10. How do you initialize State in a Class Component?
11. What is `setState()`?
12. Why should we not directly modify State?
13. What is the difference between object-based and callback-based `setState()`?
14. What is Event Handling in React?
15. Why do we use `onClick={this.handleClick}` instead of `onClick={this.handleClick()}`?

---

## 🧠 Key Takeaways

By completing Day 3, I learned:

- How to create and export React Class Components.
- How `extends Component` works.
- How to initialize and manage component State.
- How to update state using `this.setState()`.
- Why `prevState` is important for state-dependent updates.
- How to handle user interactions using `onClick`.
- How React updates the UI when state changes.
- How to manage multiple independent state properties.
- How to apply JavaScript conditions and mathematical operations in React applications.

---

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- JSX
- HTML
- CSS
- Visual Studio Code
- Git & GitHub

---

## 📈 Learning Progress

| Day | Topics | Status |
|---|---|---|
| Day 01 | React Fundamentals, JSX, Components | ✅ Completed |
| Day 02 | Props, Lists and Keys | ✅ Completed |
| Day 03 | Class Components, State, setState, Events | ✅ Completed |
| Day 04 | Conditional Rendering | 🔜 Upcoming |

---

**Consistency over perfection!**

This is Day 3 of my 25 Days of React.js Learning Journey. I am focusing on understanding concepts through hands-on implementation, debugging and interview-oriented practice.

⭐ Learning, building, debugging and growing one day at a time!