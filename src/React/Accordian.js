import React, { useState } from 'react';
import './accordian.css';
const data = [
    {
        title: "What is React?",
        content: "React is a JavaScript library for building user interfaces."
    },
    {
        title: "What is a Hook?",
        content: "Hooks let you use state and lifecycle features in functional components."
    },
    {
        title: "What is Virtual DOM?",
        content: "Virtual DOM is a lightweight copy of the real DOM."
    }
];
const Accordian = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const handleToggle = (index) => {
        //set active index 
        setActiveIndex((prevIndex) =>
            prevIndex === index ? null : index
        );
    };
    // onClick={() => handleToggle(index)} this functio call on click
    // onClick={handleToggle(index)} this type function call on render immediately
    return (
        <div className="accordion">
            {data.map((item, index) => (
                <div className="accordion-item" key={index}>
                    <button
                        className="accordion-header"
                        onClick={() => handleToggle(index)}
                    >
                        {item.title}
                        <span>{activeIndex === index ? "-" : "+"}</span>
                    </button>

                    {activeIndex === index && (
                        <div className="accordion-content">
                            {item.content}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};
export default Accordian;