import { ComponentFixture, TestBed } from "@angular/core/testing";
import { MessagesForLab } from "./messages.lab";
import { MessageService } from "../../services/message/message.service";
import { provideZonelessChangeDetection } from "@angular/core";
import { By } from "@angular/platform-browser";

describe("message component (for lab) testing:", () => {
    let fixture: ComponentFixture<MessagesForLab>;
  let component: MessagesForLab;
  let messageService: MessageService;

  beforeEach(()=>{
    TestBed.configureTestingModule({
        imports:[MessagesForLab],
        providers:[
            MessageService,
            provideZonelessChangeDetection()
        ]
    });
    fixture = TestBed.createComponent(MessagesForLab);
    component = fixture.componentInstance;

    messageService = TestBed.inject(MessageService);

  });

    it("expect component template to be empty", () => {

        //Note: there is @if"messageService.messages.length" in line 1 in template
        fixture.detectChanges();
        const msgDiv = fixture.debugElement.query(By.css('.msg'));
        expect(msgDiv).toBeNull();


    });
    it("then expect div.msg to have the messages after setting it", () => {
        messageService.messages=[{id:1,message:'First message'},
            {id:2,message:'Second message'}];
            fixture.detectChanges();

            const msgDiv = fixture.debugElement.queryAll(By.css('.msg'));
            expect(msgDiv.length).toBe(2);
            expect(msgDiv[0].nativeElement.textContent).toContain('First message');
            expect(msgDiv[1].nativeElement.textContent).toContain('Second message');


     });
});