import type { NextPage } from 'next';
import { useState } from 'react';
import { useSession } from '../hooks/useSession';
import VisualSchemaEditor from '../components/VisualSchemaEditor';

const SchemaEditorPage: NextPage = () => {
  const [schema, setSchema] = useState({});
  const session = useSession();

  return (
    <div>
      <VisualSchemaEditor schema={schema} session={session} />
    </div>
  );
};

export default SchemaEditorPage;