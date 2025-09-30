import messagingService, { MessagingService } from "./MessagingService";

export class WorkerService {
  workers() {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_BACKGROUND,
      "command",
      "worker.initialized"
    );
  }
}

const workerService = new WorkerService();
export default workerService;
