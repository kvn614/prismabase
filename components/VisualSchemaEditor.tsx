import React from 'react';
import { useState, useEffect } from 'react';

const VisualSchemaEditor = () => {
    const [schema, setSchema] = useState({});
    const [selectedModel, setSelectedModel] = useState(null);

    useEffect(() => {
        // fetch schema from prisma config
        // for now, just use an empty object
    }, []);

    const handleModelSelect = (model) => {
        setSelectedModel(model);
    };

    const handleSchemaChange = (newSchema) => {
        setSchema(newSchema);
    };

    return (
        <div>
            <h1>Visual Schema Editor</h1>
            <div>
                <select>
                    {/* render model options */}
                </select>
            </div>
            <div>
                {/* render schema editor */}
            </div>
        </div>
    );
};

export default VisualSchemaEditor;