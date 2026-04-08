import React, { useState, useEffect } from 'react';
import { Schema } from '@prisma/client';

interface VisualSchemaEditorProps {
  schema: Schema;
}

const VisualSchemaEditor: React.FC<VisualSchemaEditorProps> = ({ schema }) => {
  const [entities, setEntities] = useState<Schema['entities']>([]);
  const [relations, setRelations] = useState<Schema['relations']>([]);

  useEffect(() => {
    setEntities(schema.entities);
    setRelations(schema.relations);
  }, [schema]);

  const handleEntityClick = (entity: string) => {
    console.log(`Entity ${entity} clicked`);
  };

  return (
    <div className="visual-schema-editor">
      <h1>Visual Schema Editor</h1>
      <ul>
        {entities.map((entity) => (
          <li key={entity.name} onClick={() => handleEntityClick(entity.name)}>
            {entity.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VisualSchemaEditor;