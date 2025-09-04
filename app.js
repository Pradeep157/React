const element = React.createElement("h1", {id: "first", className: "Pradeep", style: {backgroundColor: "blue", fontSize: "40px", color: "white"}}, "Hello Coder Army...");

// {} -> id and class dal sakte hai

const root = ReactDOM.createRoot(document.getElementById('root'));
//Render karne ka new tarika
root.render(element);

// const element = React.createElement(
//   "h1",
//   { 
//     id: "first",
//     className: "Pradeep",
//     style: { 
//       backgroundColor: "yellow",
//       fontSize: "100px",
//       color: "white" 
//     }
//   },
//   "Hello Coder Army..."
// );
   