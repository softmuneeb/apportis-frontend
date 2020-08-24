import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'foodShelterSearchfilter'
})
export class FoodShelterSearchfilterPipe implements PipeTransform {
  transform(items: any[], filter: string): any {
    if (!items || !filter) {
        return items;
    }
     items = items.filter(item => item.agencyName.toLowerCase().indexOf(filter.toLowerCase()) !== -1 || item.service.toLowerCase().indexOf(filter.toLowerCase()) !== -1 || item.address.toLowerCase().indexOf(filter.toLowerCase()) !== -1  || item.eligibility.toLowerCase().indexOf(filter.toLowerCase()) !== -1  || item.phoneNumber.toLowerCase().indexOf(filter.toLowerCase()) !== -1 || item.hours.toLowerCase().indexOf(filter.toLowerCase()) !== -1 || item.websiteUrl.toLowerCase().indexOf(filter.toLowerCase()) !== -1);
    return items;
}

}