import * as XLSX from 'xlsx';

export class ExcelUtils {

    readExcelData(
        filePath: string,
      sheetName: string
    ): any[] {

        // Step 1: Read Excel workbook
        const workbook = XLSX.readFile(filePath);

        // Step 2: Get the required worksheet
        const worksheet = workbook.Sheets[sheetName];

       //  Step 3: Validate worksheet
       if (!worksheet) {
            throw new Error(`Sheet "${sheetName}" not found in Excel file`);
        }

        // Step 4: Convert worksheet into JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            defval: ''
        });

        // Step 5: Return Excel data
        return jsonData;
    }
}