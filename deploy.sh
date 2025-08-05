BUILD_DIR="dist"
S3_BUCKET="ssg.ecode-in"  # 본인 S3 버킷 이름으로 바꾸세요
AWS_PROFILE="ssg-client"            # 설정한 프로파일명

echo "[1] React 앱 빌드 시작..."
npm run build

echo "[2] S3 버킷에 업로드 중..."
aws s3 sync $BUILD_DIR s3://$S3_BUCKET --delete --profile $AWS_PROFILE

echo "[3] 배포 완료!"
