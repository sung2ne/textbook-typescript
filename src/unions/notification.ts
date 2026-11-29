
// 모든 알림이 공통으로 갖는 필드
interface BaseNotification {
  id: string;
  createdAt: Date;
  read: boolean;
}

type Notification =
  | (BaseNotification & {
      type: "email";
      subject: string;
      body: string;
    })
  | (BaseNotification & {
      type: "sms";
      phoneNumber: string;
      message: string;
    })
  | (BaseNotification & {
      type: "push";
      title: string;
      body: string;
      url?: string;
    });

function sendNotification(notification: Notification): void {
  // 공통 필드는 어디서든 접근 가능
  console.log(`알림 ID: ${notification.id}`);

  switch (notification.type) {
    case "email":
      console.log(`이메일 전송: ${notification.subject}`);
      break;
    case "sms":
      console.log(`SMS 전송 to ${notification.phoneNumber}`);
      break;
    case "push":
      console.log(`푸시 알림: ${notification.title}`);
      break;
  }
}
