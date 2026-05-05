import { useState, useEffect } from 'react';
import { useSession } from '../hooks/useSession';
import { VisualSchemaEditor } from '../components/VisualSchemaEditor';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const SchemaEditor = () => {
    const [schema, setSchema] = useState(null);
    const [error, setError] = useState(null);
    const session = useSession();

    useEffect(() => {
        const fetchSchema = async () => {
            try {
                const schema = await prisma.$queryRaw`SELECT * FROM schema`;
                setSchema(schema);
            } catch (error) {
                setError(error.message);
            }
        };
        fetchSchema();
    }, [session]);

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            {schema && <VisualSchemaEditor schema={schema} />}
        </div>
    );
};

export default SchemaEditor;