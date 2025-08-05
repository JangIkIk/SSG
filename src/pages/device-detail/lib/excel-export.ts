// package
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import dayjs from "dayjs";

/**
 * @Desc Excel 파일 생성 함수
*/

const excelExport = (metaData:any, subData:any[], fileName: string) => {
  // 디바이스 메타 헤더
  const metaHeader = ['식별값', '이름', '연락처', '위치', '상태', '등록날짜'];

  // 디바이스 내용 헤더
  const subHeader = ['데이터', '수신일시'];

  // metaData aoa 변환
   const metaRow = Object.entries(metaData).map(([key, value]) =>
  key === "created_at" ? dayjs(value as string | number | Date).format("YYYY-MM-DD HH:mm:ss") : value
);
  const subRows = subData.map(item => [item.data, dayjs(item.created_at).format("YYYY-MM-DD hh:mm")]); // 객체 배열 → 2차원 배열

  
  // 디바이스 메타 헤더 -> 디바이스 메타 내용 -> 빈줄 -> 디바이스 내용 헤더 -> 디바이스 내용
  const sheetData = [metaHeader, metaRow, [], subHeader, ...subRows];
  console.log(sheetData)

  // 2차원 배열을 기반 엑셀 워크시트 생성
  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

  // 열 너비 설정
  worksheet['!cols'] = [
    { wch: 17 }, { wch: 17 }, { wch: 17 },
    { wch: 17 }, { wch: 17 }, { wch: 17 }, { wch: 17 }
  ];

  // 새 엑셀 파일 생성
  const workbook = XLSX.utils.book_new();

  // 시트추가
  XLSX.utils.book_append_sheet(workbook, worksheet, fileName);

  // 바이너리 데이터 변환
  const excelBuffer = XLSX.write(workbook, {
    bookType: 'xlsx',
    type: 'array',
    cellStyles: true, // 스타일 활성화
  });

  // 변환데이터 Blob 객체 변환
  const blob = new Blob([excelBuffer], {
    type: 'application/octet-stream',
  });

  // 브라우저 파일 저장
  saveAs(blob, fileName);
};

export { excelExport }
