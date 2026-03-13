export default {
	handleUpdate: async () => {
		// 1. Run the Update Query
		await UpdateQuery.run();
		
		// 2. Notify the customer (optional)
		// await email_status_update.run(); 
		
		// 3. Refresh the table so the new status shows up
		await SelectQuery.run();
		
		showAlert("Ticket Updated Successfully", "success");
		closeModal("Update_Modal");
	}
}