import { Module } from "@nestjs/common";
import { AlertsController } from "./alerts.controller";
import { AlertsService } from "./alerts.service";
import { AlertsRepository } from "./alerts.repository";
import { AssetsRepository } from "src/common/repositories/assets.repository";
import { IpOfInterestRepository } from "../ip-of-interest/ip-of-interest.repository";

@Module({
  imports: [
  ],
  controllers: [AlertsController],
  providers: [
    AssetsRepository,
    IpOfInterestRepository,
    AlertsService,
    AlertsRepository
  ],
})
export class AlertsModule { }
