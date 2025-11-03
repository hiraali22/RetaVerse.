app.get('/api/shipping', async (req, res) => {
    try {
        await sql.connect(config);

        const result = await sql.query`EXEC [dbo].[shipping_get]`;

        res.json({ data: result.recordset });
    } catch (err) {
        console.error('Error fetching data:', err);
        res.status(500).send('Error fetching shipping data');
    }
});

// POST route to insert a new shipping record
app.post('/api/shipping', async (req, res) => {
    const { first_name, last_name, email, phone_number, shipping_address, city, country, postal_code, cod } = req.body;

    try {
        await sql.connect(config);

        const result = await sql.query`
            EXEC [dbo].[shipping_insert] 
                @first_name=${first_name}, 
                @last_name=${last_name}, 
                @email=${email}, 
                @phone_number=${phone_number}, 
                @shipping_address=${shipping_address}, 
                @city=${city}, 
                @country=${country}, 
                @postal_code=${postal_code}, 
                @cod=${cod}
        `;

        res.status(201).json({ message: 'Shipping data inserted successfully!' });
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).send('Error inserting shipping data');
    }
});

// DELETE route to delete a shipping record by ID
app.delete('/api/shipping/:id', async (req, res) => {
    const { id } = req.params;

    try {
        await sql.connect(config);

        const result = await sql.query`
            EXEC [dbo].[shipping_delete] @id=${id}
        `;

        res.status(200).json({ message: 'Shipping data deleted successfully!' });
    } catch (err) {
        console.error('Error deleting data:', err);
        res.status(500).send('Error deleting shipping data');
    }
});