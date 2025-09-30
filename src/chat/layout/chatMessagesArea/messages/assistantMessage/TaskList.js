import React from "react";

import "./AssistantMessage.scss";

const TaskList = ({ message }) => {
  return (
    <div>
      <p>Creating Task List</p>
      <ul style={{ padding: "5px 0px 10px 40px", margin: 0 }}>
        {message.tasks?.map((item, index) => {
          return <li key={index}>{item}</li>;
        })}
      </ul>
    </div>
  );
};

export default TaskList;
