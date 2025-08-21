import {  ResolveFn } from "@angular/router";
import { firstValueFrom } from "rxjs";
import { GeneralInfosServiceService } from "../../../server/general-infos.service.service";
import { inject } from "@angular/core";


export const generalInfosResolver: ResolveFn<any> = () => {
    const generalInfosServiceService = inject(GeneralInfosServiceService);

    return Promise.all([
      firstValueFrom(generalInfosServiceService.getIncidents()),
      firstValueFrom(generalInfosServiceService.getPendingPayments()),
      firstValueFrom(generalInfosServiceService.getNewAccounts()),
      firstValueFrom(generalInfosServiceService.getActiveUsers()),
    ]).then(([incidents, pendingPayments, newAccounts, activeUsers]) => {
      return {
        incidents,
        pendingPayments,
        newAccounts,
        activeUsers
      };
    });
}
