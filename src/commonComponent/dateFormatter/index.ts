function FormatDate(inputDate:any) {
    const date = new Date(inputDate);
    
    const day = String(date.getDate()).padStart(2, '0'); // Extract the day and ensure two digits
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Extract the month (0-based index, so add 1)
    const year = String(date.getFullYear()).slice(-2); // Extract the last two digits of the year
  
    return `${day}/${month}/${year}`;
  }

  export default FormatDate