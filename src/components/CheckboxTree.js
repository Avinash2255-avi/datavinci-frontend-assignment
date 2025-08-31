import React, { useState } from "react";

const data = {
  label: "Select All",
  children: [
    {
      label: "Fruits",
      children: [
        { label: "Apple" },
        { label: "Banana" },
        { label: "Orange" },
      ],
    },
    {
      label: "Vegetables",
      children: [
        { label: "Carrot" },
        { label: "Potato" },
        { label: "Tomato" },
      ],
    },
  ],
};

function NestedCheckbox({ node, onChange, checkedState }) {
  const checked = checkedState[node.label]?.checked || false;
  const indeterminate = checkedState[node.label]?.indeterminate || false;

  return (
    <div style={{ marginLeft: "20px" }}>
      <input
        type="checkbox"
        checked={checked}
        ref={(el) => {
          if (el) el.indeterminate = indeterminate;
        }}
        onChange={(e) => onChange(node, e.target.checked)}
      />
      <label style={{ marginLeft: "8px" }}>{node.label}</label>

      {node.children && (
        <div>
          {node.children.map((child) => (
            <NestedCheckbox
              key={child.label}
              node={child}
              onChange={onChange}
              checkedState={checkedState}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CheckboxTree() {
  const [checkedState, setCheckedState] = useState({});

  const updateState = (node, isChecked) => {
    const newState = { ...checkedState };

    
    const setAllChildren = (n, checked) => {
      newState[n.label] = { checked, indeterminate: false };
      if (n.children) n.children.forEach((c) => setAllChildren(c, checked));
    };

    setAllChildren(node, isChecked);

    
    const findParent = (root, target) => {
      if (root.children?.some((c) => c.label === target.label)) return root;
      for (let child of root.children || []) {
        const res = findParent(child, target);
        if (res) return res;
      }
      return null;
    };

    
    const updateParents = (n, parent) => {
      if (!parent) return;
      const siblings = parent.children;

      const allChecked = siblings.every(
        (s) => newState[s.label]?.checked === true
      );
      const noneChecked = siblings.every(
        (s) => newState[s.label]?.checked === false
      );

      if (allChecked) {
        newState[parent.label] = { checked: true, indeterminate: false };
      } else if (noneChecked) {
        newState[parent.label] = { checked: false, indeterminate: false };
      } else {
        newState[parent.label] = { checked: false, indeterminate: true };
      }

      updateParents(parent, findParent(data, parent));
    };

    updateParents(node, findParent(data, node));
    setCheckedState(newState);
  };

  return (
    <div>
      <NestedCheckbox
        node={data}
        onChange={updateState}
        checkedState={checkedState}
      />
    </div>
  );
}
