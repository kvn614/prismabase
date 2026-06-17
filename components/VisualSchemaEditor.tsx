import type { FC } from 'react';
import { useEffect, useState } from 'react';

interface VisualSchemaEditorProps {
  schema: any;
  session: any;
}

const VisualSchemaEditor: FC<VisualSchemaEditorProps> = ({ schema, session }) => {
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    // fetch schema from prisma when component mounts
  }, []);

  return (
    <div>
      {editing ? (
        <div>
          <!-- editing mode -->
        </div>
      ) : (
        <div>
          <!-- read only mode -->
        </div>
      )}
    </div>
  );
};

export default VisualSchemaEditor;