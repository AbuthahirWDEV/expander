import { useState } from "react";

function App() {
  
  return (
    <>
      <TextExpander>
        lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </TextExpander>
      <TextExpander className="box" collapseWord={15}>
        lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </TextExpander>
      <TextExpander expanded={true}>
        lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </TextExpander>
    </>
  );
}
function TextExpander({
  children,
  collapseWord= 20,
  expandButtonText = "Show more..",
  collapseButtonText = "Show less..",
  expanded = false,
  className,
}) {
  const [isExpanded, setIsExpanded] = useState(expanded);

  const displayText = isExpanded ? children : children.split(" ").slice(0, collapseWord).join(" ") + "...";

  function handleClick() {
    setIsExpanded(!isExpanded);
  }

  return (
    <div className={className}>
      <span>{displayText}</span>
      <button onClick={handleClick}>
        {isExpanded ? collapseButtonText : expandButtonText}
      </button>
    </div>
  );
}
export default App;
