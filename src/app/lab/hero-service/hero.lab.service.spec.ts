import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing"
import { HeroServiceForLab } from "./hero.lab.service";
import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { provideZonelessChangeDetection } from "@angular/core";

describe("hero service (for lab) http testing:", () => {
    let httpTesting: HttpTestingController;
    let heroLabService : HeroServiceForLab;
    let heroLabUrl='http://localhost:3000/heroes';

    beforeEach(()=>{

        TestBed.configureTestingModule({
            providers:[
                provideHttpClient(),
                provideHttpClientTesting(),
                provideZonelessChangeDetection()

            ]
        });

        httpTesting = TestBed.inject(HttpTestingController);
        heroLabService = TestBed.inject(HeroServiceForLab)
    });


    
    it("getHeroes function: send request and receive response successfully", () => { 
        heroLabService.getHeroes().subscribe({next:(data)=>{
            expect(data).toHaveSize(2);
        }})

        let testReq = httpTesting.expectOne(heroLabUrl)
        expect(testReq.request.method).toBe("GET")

        testReq.flush([{id:10,name:"bat man",strength:20},{id:20,name:"super man",strength:50}])


    });

    it("updateHero function: send request and receive response successfully", () => {
        heroLabService.updateHero({id:10,name:"bat man",strength:20})
        .subscribe({next:(data)=>{
            expect(data.name).toBe("bat man")
        }})
         let testReq = httpTesting.expectOne(heroLabUrl)
        expect(testReq.request.method).toBe("PUT")

        testReq.flush({id:10,name:"bat man",strength:35})


     })


afterEach(()=>{
    httpTesting.verify();
})
})