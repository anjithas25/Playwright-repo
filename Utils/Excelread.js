import XLSX from 'xlsx'


export function getCellData(row,column){
const workbook=XLSX.readFile('Utils/Testdata.xlsx')
const sheet=workbook.Sheets['LOGINPAGE']
const celladdress=XLSX.utils.encode_cell({
r:row-1,
c:column-1
})
const cell=sheet[celladdress]
return cell?cell.v:undefined
}

//encode_cell:-used to convert excel to json
//?:=turnery operator-if it is true we need to get the value from the cell otherwise(false)we need to get undefined.
codegen