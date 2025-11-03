app.get('/api/contact-us', async (req, res) => {
    try {
        await sql.connect(config);

        const result = await sql.query`EXEC [dbo].[contact_us_get]`;

        res.json({ data: result.recordset });
    } catch (err) {
        console.error('Error fetching data:', err);
        res.status(500).send('Error fetching contact data');
    }
});

// POST route to insert a new record into the contact_us table
app.post('/api/contact-us', async (req, res) => {
    const { name, email, message } = req.body;

    try {
        await sql.connect(config);

        const result = await sql.query`
            EXEC [dbo].[contact_us_insert] 
                @name=${name}, 
                @email=${email}, 
                @message=${message}
        `;

        res.status(201).json({ message: 'Contact message inserted successfully!' });
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).send('Error inserting contact data');
    }
});

// DELETE route to delete a contact_us record by ID
app.delete('/api/contact-us/:id', async (req, res) => {
    const { id } = req.params;

    try {
        await sql.connect(config);

        const result = await sql.query`
            EXEC [dbo].[contact_us_delete] @id=${id}
        `;

        res.status(200).json({ message: 'Contact message deleted successfully!' });
    } catch (err) {
        console.error('Error deleting data:', err);
        res.status(500).send('Error deleting contact data');
    }
});