import React, { useEffect, useState } from 'react';
import { fetchSections, createSection, deleteSection } from '../services/api';

const Sections = () => {
    const [sections, setSections] = useState([]);
    const [newSectionName, setNewSectionName] = useState('');

    useEffect(() => {
        const loadSections = async () => {
            const data = await fetchSections();
            setSections(data);
        };
        loadSections();
    }, []);

    const handleAddSection = async () => {
        if (newSectionName) {
            const section = await createSection({ name: newSectionName });
            setSections([...sections, section]);
            setNewSectionName('');
        }
    };

    const handleDeleteSection = async (id) => {
        await deleteSection(id);
        setSections(sections.filter(section => section.id !== id));
    };

    return (
        <div>
            <h1>Manage Sections</h1>
            <input
                type="text"
                value={newSectionName}
                onChange={(e) => setNewSectionName(e.target.value)}
                placeholder="New Section Name"
            />
            <button onClick={handleAddSection}>Add Section</button>
            <ul>
                {sections.map(section => (
                    <li key={section.id}>
                        {section.name}
                        <button onClick={() => handleDeleteSection(section.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sections;