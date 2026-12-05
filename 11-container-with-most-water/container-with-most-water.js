/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    let left=0
    let right=height.length-1
    let max_area=0
    while(left<right){
        let h=Math.min(height[left],height[right])
        let width=right-left
        let curr_area = h*width
        max_area=Math.max(max_area,curr_area)
        if(height[left]<height[right]){
            left+=1
        }else{
            right-=1
        }
    }
    return max_area
    
};