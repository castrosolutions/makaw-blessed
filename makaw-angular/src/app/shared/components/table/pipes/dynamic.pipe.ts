import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "dynamic"
})
export class DynamicPipe implements PipeTransform {
  transform(value: string, modifier: string) {
    if (!value) return;
    if (!modifier) return value;
    // Evaluate pipe string
    // return eval("this." + modifier + "('" + value + "')");
    let expectedFormat = new Date(value);
    return "a";
  }
  // Returns 'enabled' or 'disabled' based on input value
  statusFromBoolean(value: string): string {
    switch (value) {
      case "true":
      case "1":
        return "enabled";
      default:
        return "disabled";
    }
  }

  // Returns a human friendly time format e.g: '14 minutes ago', 'yesterday'
  humanizeDate(value: string): string {
    // Humanize if date difference is within a week from now else returns 'December 20, 2016' format
    // if (moment().diff(moment(value), 'days') < 8) return moment(value).fromNow();
    // return moment(value).format('MMMM Do YYYY');
    let date = new Date(value);
    let humanDate = `${date.getMonth() +
      1}/${date.getDate()}/${date.getFullYear()}`;
    return humanDate;
  }
}
export const DYNAMIC_PIPES = [DynamicPipe];
