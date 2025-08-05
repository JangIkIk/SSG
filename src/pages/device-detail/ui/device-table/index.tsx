// package
import dayjs from "dayjs";
// slice
import { S } from "./styles";
// layer
import Button from "@/shared/ui/button";
import { useGetDeviceTable } from "@/entity/device/get-device-table";
import { usePagination } from "@/shared/hooks/usePagination";

/**
 * @Desc 디바이스 상세보기 표
 */
function DeviceTable() {
  const { fetchData } = useGetDeviceTable();

  const { currentPage, goToPage, pageButton, isFirstPage, isLastPage } =
    usePagination({ totalPage: fetchData?.maxPage || 1 });


  if (!fetchData || fetchData.list.length === 0) {
    return <div>데이터가 존재하지 않습니다</div>;
  }

  return (
    <S.DeviceTableContainer>
      <table className="_table">
        <thead className="_thead">
          <tr>
            <th className="_thead-th">데이터</th>
            <th className="_thead-th">수신 일시</th>
          </tr>
        </thead>
        <tbody>
          {fetchData.list.map((deviceLog, idx) => (
            <tr key={idx} className="_tbody-tr">
              <td className="_tbody-td">{deviceLog.data}</td>
              <td className="_tbody-td">
                {dayjs(deviceLog.created_at).format("YYYY-MM-DD HH:mm")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="_pagination">
        <Button
          size="small"
          variant="outline"
          disabled={isFirstPage}
          onClick={() => goToPage(currentPage - 1)}
        >
          {"<"}
        </Button>
        {pageButton.map((value, idx) => (
          <Button
            key={idx}
            size="small"
            variant={value === currentPage ? "primary" : "outline"}
            onClick={() => goToPage(value)}
          >
            {value}
          </Button>
        ))}
        <Button
          size="small"
          variant="outline"
          disabled={isLastPage}
          onClick={() => goToPage(currentPage + 1)}
        >
          {">"}
        </Button>
      </div>
    </S.DeviceTableContainer>
  );
}

export default DeviceTable;
