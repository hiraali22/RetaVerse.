app.get('/api/user-get/:userId', async (req, res) => {
    const userId = req.params.userId;  // Get the userId from the URL params

    try {
        // Connect to the MSSQL server
        await sql.connect(config);

        // Call the stored procedure with the input parameter
        const result = await sql.query`EXEC user_get @user_id=${userId}`;

        // Send the data back as JSON
        res.json({ data: result.recordset });
    } catch (err) {
        console.error('Error getting user:', err);
        res.status(500).send('Error getting user');
    }
});

app.post('/api/user', async (req, res) => {
    const { name, email, password } = req.body;  // Get user data from the request body

    try {
        // Connect to the MSSQL server
        await sql.connect(config);

        // Call the user_insert stored procedure
        const result = await sql.query`
            EXEC [dbo].[user_insert] @name=${name}, @email=${email}, @password=${password}
        `;

        // Send a success response
        res.status(201).json({ message: 'User inserted successfully!', data: result.recordset });
    } catch (err) {
        console.error('Error inserting user:', err);
        res.status(500).send('Error inserting user');
    }
});

app.get('/api/user-delete/:userId', async (req, res) => {
    const userId = req.params.userId;  // Get the userId from the URL params

    try {
        // Connect to the MSSQL server
        await sql.connect(config);

        // Call the stored procedure with the input parameter
        const result = await sql.query`EXEC user_delete @user_id=${userId}`;

        // Send the data back as JSON
        res.json({ data: result.recordset });
    } catch (err) {
        console.error('Error deleting user:', err);
        res.status(500).send('Error deleting user');
    }
});