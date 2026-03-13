export default {
	generateTicketID: () => {
		const randomNum = Math.floor(1000 + Math.random() * 9000);
		return "TKT-" + randomNum;
	},

	onSubmitClick: async () => {
		// 1. Generate the ID
		const newID = this.generateTicketID();
		const timestamp = moment().format("YYYY-MM-DD HH:mm:ss");
		
		// 2. Run the Insert Query and pass the ID/Date as params
		await InsertQuery.run({ 
			"TicketID": newID,
			"CreatedAt": timestamp
		});
		
		// 3. Trigger SMTP emails (Make sure these names match your sidebar!)
		await email_customer.run();
		await email_admin.run();
		
		// 4. Success message
		showAlert("Ticket Created! ID: " + newID, "success");
		
		// 5. Clear the form
		resetWidget("Form1"); 
	}
}