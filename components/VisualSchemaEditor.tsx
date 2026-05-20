import React, { useState, useEffect } from 'react';
import { useSession } from '../hooks/useSession';
import { PrismaClient } from '@prisma/client';

const VisualSchemaEditor = () => {
    const { user, loading } = useSession();
    const [schema, setSchema] = useState([]);
    const prisma = new PrismaClient();

    useEffect(() => {
        if (!loading) {
            const fetchSchema = async () => {
                try {
                    const data = await prisma.$queryRaw`SELECT * FROM schema`;
                    setSchema(data);
                } catch (error) {
                    console.error(error);
                }
            };
            fetchSchema();
        }
    }, [loading]);

    if (loading || schema.length === 0) {
        return <div>No schema found or loading...</div>;
    }

    return (
        <div>
            {schema.map((item) => (
                <div key={item.id}>{item.name}</div>
            ))}
        </div>
    );
};

export default VisualSchemaEditor;