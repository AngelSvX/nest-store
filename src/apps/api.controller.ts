import { Controller, Get, Logger } from "@nestjs/common";

@Controller('/test')
export class TestController {
    private readonly logger = new Logger(TestController.name);

    @Get('/message')
    async message() {
        return {
            data: "Controlador funcionando"
        }
    }
}