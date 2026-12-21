import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/components/ui/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import { Spinner } from "@/components/ui/spinner"
import { FileTextIcon, DownloadIcon, PresentationIcon, FileArchiveIcon, CopyIcon, RefreshCcwIcon, ThumbsUpIcon, ThumbsDownIcon } from "lucide-react"

export default function MessageExample() {
  return (
    <ExampleWrapper>
      <MessageDefault />
      <MessageWithAvatar />
      <MessageGroupExample />
      <MessageGroupChat />
      <MessageHeaderFooter />
      <MessageActions />
      <MessageAttachment />
      <MessageAttachmentGroup />
    </ExampleWrapper>
  )
}

function MessageDefault() {
  return (
    <Example title="메시지">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-10">
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>프로덕션에 바로 배포하는 중입니다.</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>금요일 오후 4시 55분입니다.</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>한 줄만 바꾸면 됩니다.</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <BubbleGroup>
              <Bubble variant="muted">
                <BubbleContent>
                  언제나 한 줄만 고치면 됩니다 😭. 이번에는 테스트를 꼭 실행하세요.
                </BubbleContent>
              </Bubble>
              <Bubble variant="muted">
                <BubbleContent>좋아요, 진행하세요.</BubbleContent>
              </Bubble>
            </BubbleGroup>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageWithAvatar() {
  return (
    <Example title="아바타">
      <div className="flex w-full max-w-md flex-col gap-10">
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/shadcn.png"
                alt="@shadcn"
                className="grayscale"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>문제가 발생했습니다. 원인을 아시나요?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                최근 배포를 확인했더니 의존성 설치 중에 빌드가 실패했습니다.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>문제가 발생했습니다. 원인을 아시나요?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://avatar.vercel.sh/shadcn"
                alt="@shadcn"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent className="space-y-2">
                <div>
                  최근 배포를 확인했더니 의존성 설치 중에 빌드가 실패했습니다.
                </div>
                <div>로그의 정확한 오류 메시지를 알려 주시겠어요?</div>
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="destructive">
              <BubbleContent>문제가 발생했습니다. 원인을 아시나요?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageGroupExample() {
  return (
    <Example title="그룹">
      <div className="flex w-full max-w-md flex-col gap-10">
        <MessageGroup>
          <Message>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>레지스트리 주소를 확인했습니다.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  컴포넌트와 예제 JSON은 이제 UI 레지스트리에 있습니다.
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <MessageGroup>
          <Message align="end">
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>레지스트리 주소를 확인했습니다.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  컴포넌트와 예제 JSON은 이제 UI 레지스트리에 있습니다.
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <MessageGroup>
          <Message align="end">
            <MessageAvatar />
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>레지스트리 주소를 확인했습니다.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageAvatar>
              <Avatar>
                <AvatarImage
                  src="https://avatar.vercel.sh/shadcn"
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  컴포넌트와 예제 JSON은 이제 UI 레지스트리에 있습니다.
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <MessageGroup>
          <Message>
            <MessageAvatar />
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>레지스트리 주소를 확인했습니다.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarImage
                  src="https://avatar.vercel.sh/shadcn"
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  컴포넌트와 예제 JSON은 이제 UI 레지스트리에 있습니다.
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
      </div>
    </Example>
  )
}

function MessageGroupChat() {
  return (
    <Example title="그룹 채팅">
      <div className="flex w-full max-w-md flex-col gap-10">
        <Message align="end">
          <MessageContent>
            <Bubble variant="tinted">
              <BubbleContent>
                대시보드 사용자가 0으로 나오는 이유는 무엇인가요
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <MessageGroup>
          <Message>
            <MessageAvatar />
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>“영”을 정의해 보세요.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarImage
                  src="https://github.com/evilrabbit.png"
                  alt="@evilrabbit"
                />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>무슨 뜻인가요?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <Message align="end">
          <MessageContent>
            <Bubble variant="tinted">
              <BubbleContent>
                <span className="font-medium">@eve</span> 확인해 주시겠어요?
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <Marker role="status">
            <MarkerIcon>
              <Spinner />
            </MarkerIcon>
            <MarkerContent>로그를 확인하는 중...</MarkerContent>
          </Marker>
        </Message>
        <Message>
          <MessageContent>
            <MessageHeader>이브</MessageHeader>
            <Bubble variant="ghost">
              <BubbleContent>
                <span className="whitespace-pre-wrap">
                  {`I found the following error in the logs:

- Error: No users found
- Stack trace:
  - at src/users/services/user-service.ts:123
  - at src/users/services/get-user.ts:230

Can you check if the users are being created?`}
                </span>
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageHeaderFooter() {
  return (
    <Example title="머리글과 바닥글">
      <div className="flex w-full max-w-md flex-col gap-12">
        <Message align="end">
          <MessageContent>
            <MessageHeader className="justify-end">나</MessageHeader>
            <Bubble>
              <BubbleContent>
                이 톤을 차분하게 유지하고 오늘 업데이트를 보낼까요?
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>전달됨</span>
              <Button variant="ghost" size="xs">
                실행 취소
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="start">
          <MessageContent>
            <MessageHeader>
              <span>올리비아</span>
              <span className="ml-auto font-normal">1분 전</span>
            </MessageHeader>
            <Bubble variant="muted">
              <BubbleContent>
                로그를 확인했습니다. 다시 시도가 끝났고 빠졌던 청구서가 포함되었습니다.
              </BubbleContent>
              <BubbleReactions>
                <Button variant="ghost" size="xs">
                  감사합니다
                </Button>
              </BubbleReactions>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>지원 대기열에서</span>
              <Button variant="ghost" size="xs">
                복사
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <MessageHeader>마리나</MessageHeader>
            <Bubble variant="outline">
              <BubbleContent>
                정확한 필터 경로와 내보내기 기록 링크를 넣어 답장을 작성했습니다.
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>초안 준비됨</span>
              <Button variant="outline" size="xs">
                검토
              </Button>
              <Button size="xs">보내기</Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="start">
          <MessageContent>
            <MessageHeader>도우미 메모</MessageHeader>
            <Bubble variant="ghost">
              <BubbleContent>
                고스트 메시지는 테두리 없이 긴 도우미 메모를 본문과 같은 줄에 맞춥니다.
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>내부 전용</span>
              <Button variant="ghost" size="xs">
                고정
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <MessageHeader className="justify-end">
              자동화 경고
            </MessageHeader>
            <Bubble variant="destructive">
              <BubbleContent>
                이전 내보내기 링크는 10분 뒤 만료됩니다. 밖으로 보내기 전에 다시 만드세요.
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>조치 필요</span>
              <Button variant="destructive" size="xs">
                다시 생성
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageAttachment() {
  return (
    <Example title="첨부">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <Message align="end">
          <MessageContent>
            <Attachment orientation="vertical">
              <AttachmentMedia variant="image">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80"
                  alt="작업공간"
                />
              </AttachmentMedia>
            </Attachment>
            <Bubble>
              <BubbleContent>
                이미지입니다. PDF에 넣어 주시겠어요? 표지로 사용해 주세요.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                완료했습니다. 이미지를 표지로 넣은 PDF입니다.
              </BubbleContent>
            </Bubble>
            <Attachment>
              <AttachmentMedia>
                <FileTextIcon
                />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>sales-dashboard.pdf</AttachmentTitle>
                <AttachmentDescription>PDF · 2.4MB</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction
                  type="button"
                  title="다운로드"
                  aria-label="다운로드"
                  size="icon-sm"
                  variant="secondary"
                >
                  <DownloadIcon
                  />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>감사합니다. 좋아 보입니다.</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageAttachmentGroup() {
  return (
    <Example title="첨부 묶음">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <Message align="end">
          <MessageContent>
            <AttachmentGroup className="w-[80%]">
              <Attachment orientation="vertical">
                <AttachmentMedia variant="image">
                  <img
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80"
                    alt="작업공간"
                  />
                </AttachmentMedia>
              </Attachment>
              <Attachment orientation="vertical">
                <AttachmentMedia variant="image">
                  <img
                    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80"
                    alt="책상"
                  />
                </AttachmentMedia>
              </Attachment>
              <Attachment orientation="vertical">
                <AttachmentMedia variant="image">
                  <img
                    src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80"
                    alt="사무실"
                  />
                </AttachmentMedia>
              </Attachment>
            </AttachmentGroup>
            <Bubble>
              <BubbleContent>
                브랜드 사진입니다. 발표 자료에 넣어 주시겠어요?
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                완료했습니다. 초안 발표 자료와 내보낸 파일입니다.
              </BubbleContent>
            </Bubble>
            <AttachmentGroup className="w-full">
              <Attachment className="w-64">
                <AttachmentMedia>
                  <FileTextIcon
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>brand-deck.pdf</AttachmentTitle>
                  <AttachmentDescription>PDF · 3.1MB</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    type="button"
                    title="다운로드"
                    aria-label="브랜드-발표.pdf 다운로드"
                    size="icon-sm"
                    variant="secondary"
                  >
                    <DownloadIcon
                    />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
              <Attachment className="w-64">
                <AttachmentMedia>
                  <PresentationIcon
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>brand-deck.key</AttachmentTitle>
                  <AttachmentDescription>Keynote · 9MB</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    type="button"
                    title="다운로드"
                    aria-label="브랜드-발표.key 다운로드"
                    size="icon-sm"
                    variant="secondary"
                  >
                    <DownloadIcon
                    />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
              <Attachment className="w-64">
                <AttachmentMedia>
                  <FileArchiveIcon
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>brand-assets.zip</AttachmentTitle>
                  <AttachmentDescription>ZIP · 4.2MB</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    type="button"
                    title="다운로드"
                    aria-label="브랜드-자료.zip 다운로드"
                    size="icon-sm"
                    variant="secondary"
                  >
                    <DownloadIcon
                    />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            </AttachmentGroup>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageActions() {
  return (
    <Example title="작업">
      <div className="flex w-full max-w-md flex-col gap-10">
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>
                배포 상태가 어떤가요?
              </BubbleContent>
            </Bubble>
            <MessageFooter>
              <Button
                variant="ghost"
                size="icon"
                aria-label="복사"
                title="복사"
              >
                <CopyIcon
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="다시 시도"
                title="다시 시도"
              >
                <RefreshCcwIcon
                />
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                설치 실패는 작업공간 패키지에서 납니다. 정확한 로그 줄을 열거나 배포를 다시 시도할 수 있습니다.
              </BubbleContent>
            </Bubble>
            <MessageFooter>
              <Button
                variant="ghost"
                size="icon"
                aria-label="복사"
                title="복사"
              >
                <CopyIcon
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="좋아요"
                title="좋아요"
              >
                <ThumbsUpIcon
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="싫어요"
                title="싫어요"
              >
                <ThumbsDownIcon
                />
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>
                링크를 보내 주세요. 확인해 볼게요.
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span className="font-normal text-destructive">
                보내지 못했습니다
              </span>
              <Button variant="secondary" size="xs">
                다시 시도
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}
