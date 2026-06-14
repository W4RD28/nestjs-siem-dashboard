import { Module } from "@nestjs/common";
import { IpOfInterestController } from "./ip-of-interest.controller";
import { IpOfInterestRepository } from "./ip-of-interest.repository";
import { IpOfInterestService } from "./ip-of-interest.service";

@Module({
  imports: [
  ],
  controllers: [IpOfInterestController],
  providers: [
    IpOfInterestService,
    IpOfInterestRepository
  ],
})
export class IpOfInterestModule { }
