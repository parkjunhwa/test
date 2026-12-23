import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { BluetoothIcon, Trash2Icon } from "lucide-react"

export default function AlertDialogExample() {
  return (
    <ExampleWrapper>
      <AlertDialogBasic />
      <AlertDialogWithMedia />
      <AlertDialogDestructive />
      <AlertDialogInDialog />
      <AlertDialogRtl />
    </ExampleWrapper>
  )
}

function AlertDialogBasic() {
  return (
    <Example title="기본" className="items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex min-w-0 flex-col items-center gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <AlertDialog>
            <AlertDialogTrigger
              render={<Button variant="outline">기본</Button>}
            />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>정말로 진행할까요?</AlertDialogTitle>
                <AlertDialogDescription>
                  이 작업은 되돌릴 수 없습니다. 계정이 영구 삭제되고 서버의 데이터도 지워집니다.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>취소</AlertDialogCancel>
                <AlertDialogAction>계속</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <div className="flex min-w-0 flex-col items-center gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline">작게</Button>} />
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>액세서리 연결을 허용할까요?</AlertDialogTitle>
                <AlertDialogDescription>
                  USB 액세서리가 이 기기에 연결되도록 허용할까요?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>허용 안 함</AlertDialogCancel>
                <AlertDialogAction>허용</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </Example>
  )
}

function AlertDialogWithMedia() {
  return (
    <Example title="미디어 포함" className="items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex min-w-0 flex-col items-center gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <AlertDialog>
            <AlertDialogTrigger
              render={<Button variant="outline">기본 (미디어)</Button>}
            />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogMedia>
                  <BluetoothIcon
                  />
                </AlertDialogMedia>
                <AlertDialogTitle>정말로 진행할까요?</AlertDialogTitle>
                <AlertDialogDescription>
                  계정이 영구 삭제되고 서버의 데이터도 지워집니다.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>취소</AlertDialogCancel>
                <AlertDialogAction>계속</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <div className="flex min-w-0 flex-col items-center gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <AlertDialog>
            <AlertDialogTrigger
              render={<Button variant="outline">작게 (미디어)</Button>}
            />
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogMedia>
                  <BluetoothIcon
                  />
                </AlertDialogMedia>
                <AlertDialogTitle>액세서리 연결을 허용할까요?</AlertDialogTitle>
                <AlertDialogDescription>
                  USB 액세서리가 이 기기에 연결되도록 허용할까요?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>허용 안 함</AlertDialogCancel>
                <AlertDialogAction>허용</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </Example>
  )
}

function AlertDialogDestructive() {
  return (
    <Example title="삭제" className="items-center">
      <AlertDialog>
        <AlertDialogTrigger
          render={<Button variant="destructive">채팅 삭제</Button>}
        />
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
              <Trash2Icon
              />
            </AlertDialogMedia>
            <AlertDialogTitle>채팅을 삭제할까요?</AlertDialogTitle>
            <AlertDialogDescription>
              이 채팅은 영구적으로 삭제됩니다. <a href="#">설정</a>에서 이 대화에 저장된 기억도 지울 수 있습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="ghost">취소</AlertDialogCancel>
            <AlertDialogAction variant="destructive">삭제</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Example>
  )
}

function AlertDialogInDialog() {
  return (
    <Example title="대화상자 안" className="items-center">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          대화상자 열기
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>알림 대화상자 예제</DialogTitle>
            <DialogDescription>
              아래 버튼을 누르면 알림 대화상자가 열립니다.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <AlertDialog>
              <AlertDialogTrigger render={<Button />}>
                알림 대화상자 열기
              </AlertDialogTrigger>
              <AlertDialogContent size="sm">
                <AlertDialogHeader>
                  <AlertDialogTitle>정말로 진행할까요?</AlertDialogTitle>
                  <AlertDialogDescription>
                    이 작업은 되돌릴 수 없습니다. 계정이 영구 삭제되고 서버의 데이터도 지워집니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>취소</AlertDialogCancel>
                  <AlertDialogAction>계속</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function AlertDialogRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <AlertDialog>
          <AlertDialogTrigger
            render={<Button variant="outline">فتح التنبيه</Button>}
          />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>هل تريد المتابعة؟</AlertDialogTitle>
              <AlertDialogDescription>
                لا يمكن التراجع عن هذا الإجراء. سيتم حذف الحساب نهائياً.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>إلغاء</AlertDialogCancel>
              <AlertDialogAction>متابعة</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DirectionProvider>
    </Example>
  )
}
