using System.ComponentModel.DataAnnotations;

namespace EventEase.Data
{
    public class Registration
    {
        [Required(ErrorMessage = "Name is required")]
        [MinLength(2)]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Enter a valid email")]
        public string Email { get; set; } = string.Empty;

        public int EventId { get; set; }
    }
}