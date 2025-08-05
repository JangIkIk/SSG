import { S } from "./style"
import caution404 from "@/assets/caution404.svg"

/**
 * @Desc Route 404 Page
*/
const NotFound = () => {

    return (
        <S.NotFoundLayout>
            <img className="_img" src={caution404}/>
            <h1 className="_title">죄송합니다</h1>
            <p className="_content">해당 페이지를 찾을 수 없습니다.</p>
        </S.NotFoundLayout>
    )
}

export default NotFound