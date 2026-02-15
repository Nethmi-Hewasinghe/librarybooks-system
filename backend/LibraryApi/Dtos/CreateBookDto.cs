using System.ComponentModel.DataAnnotations;

namespace LibraryApi.Dtos;

public class CreateBookDto
{
    [Required(ErrorMessage = "Title is required")]
    [StringLength(200, ErrorMessage = "Title can be max 200 characters")]
    public string Title { get; set; } = "";

    [Required(ErrorMessage = "Author is required")]
    [StringLength(120, ErrorMessage = "Author can be max 120 characters")]
    public string Author { get; set; } = "";

    [StringLength(2000, ErrorMessage = "Description can be max 2000 characters")]
    public string Description { get; set; } = "";
}
