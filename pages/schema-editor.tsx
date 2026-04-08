import type { NextPage } from 'next';
import VisualSchemaEditor from '../components/VisualSchemaEditor';
import { schema } from '../prisma/config';

const SchemaEditorPage: NextPage = () => {
  return (
    <VisualSchemaEditor schema={schema} />
  );
};

export default SchemaEditorPage;